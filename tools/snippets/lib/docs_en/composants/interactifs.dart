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
