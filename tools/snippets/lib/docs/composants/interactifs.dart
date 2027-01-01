import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs/mon_bot/lib/leaderboard/leaderboard.dart';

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
        ..setDescription('Voir le classement')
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
    builder: MessageBuilder.text('Bannir ${target.username} ?'),
    confirmLabel: 'Bannir',
    cancelLabel: 'Annuler',
    timeout: const Duration(seconds: 30),
  );
  if (!confirmed) {
    return;
  }

  await target.ban();
  await ctx.interaction.editReply(
    builder: MessageBuilder.text('${target.username} est banni.'),
  );
}
// #endregion

// #region wait_message
Future<void> createEvent(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Quel est le nom de l\'événement ?'),
  );

  final message = await ctx.waitForMessage(
    timeout: const Duration(minutes: 2),
  );
  if (message == null) {
    return;
  }

  await ctx.interaction.editReply(
    builder: MessageBuilder.text('Événement créé : ${message.content}'),
  );
}
// #endregion

// #region wait_button
Future<void> chooseSize(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Quelle taille ?')
      ..addButtons([
        Button.primary('size:small', label: 'Petite'),
        Button.primary('size:large', label: 'Grande'),
      ]),
  );

  final click = await ctx.waitForButton('size:{choice}');
  if (click == null) {
    return;
  }

  await click.interaction.update(
    builder: MessageBuilder.text('Choix : ${click.customId}'),
  );
}
// #endregion

// #region wait_select
Future<void> chooseRole(GuildCommandContext ctx, CommandOptions options) async {
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Quel rôle donner ?')
      ..addSelectMenu(SelectMenu.role('setup:role')),
  );

  final choice = await ctx.waitForSelect<Role>('setup:role');
  if (choice == null) {
    return;
  }

  await choice.ctx.interaction.update(
    builder: MessageBuilder.text('Rôle : ${choice.values.single.name}'),
  );
}
// #endregion
