import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/leaderboard/leaderboard.dart';

Future<void> update(GuildButtonContext ctx) async {
  // #region update
  await ctx.interaction.update(builder: MessageBuilder.text('Page 2'));
  // #endregion
}

void paginate(Client client, List<String> players) {
  // #region paginate
  final leaderboard = Leaderboard(players);

  client
    ..register(() => leaderboard)
    ..commands.declare((command) {
      command
        ..setName('leaderboard')
        ..setDescription('Show the leaderboard')
        ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
          await ctx.interaction.reply(
            builder: await leaderboard.open(ownerId: ctx.member.id),
          );
        });
    });
  // #endregion
}

// #region confirm
Future<void> ban(GuildCommandContext ctx, CommandOptions options) async {
  final target = options.require<Member>('member');

  final confirmed = await ctx.interaction.confirm(
    builder: MessageBuilder.text('Ban ${target.username}?'),
    confirmLabel: 'Ban',
    cancelLabel: 'Cancel',
    timeout: const Duration(seconds: 30),
  );
  if (!confirmed) {
    return;
  }

  await target.ban();
  await ctx.interaction.editReply(
    builder: MessageBuilder.text('${target.username} is banned.'),
  );
}
// #endregion

// #region wait_message
Future<void> createEvent(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(
    builder: MessageBuilder.text('What is the name of the event?'),
  );

  final message = await ctx.waitForMessage(
    timeout: const Duration(minutes: 2),
  );
  if (message == null) {
    return;
  }

  await ctx.interaction.editReply(
    builder: MessageBuilder.text('Event created: ${message.content}'),
  );
}
// #endregion

// #region wait_button
Future<void> chooseSize(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Which size?')
      ..addButtons([
        Button.primary('size:small', label: 'Small'),
        Button.primary('size:large', label: 'Large'),
      ]),
  );

  final click = await ctx.waitForButton('size:{choice}');
  if (click == null) {
    return;
  }

  await click.interaction.update(
    builder: MessageBuilder.text('Choice: ${click.customId}'),
  );
}
// #endregion

// #region wait_select
Future<void> chooseRole(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Which role to give?')
      ..addSelectMenu(SelectMenu.role('setup:role')),
  );

  final choice = await ctx.waitForSelect<Role>('setup:role');
  if (choice == null) {
    return;
  }

  await choice.ctx.interaction.update(
    builder: MessageBuilder.text('Role: ${choice.values.single.name}'),
  );
}
// #endregion
