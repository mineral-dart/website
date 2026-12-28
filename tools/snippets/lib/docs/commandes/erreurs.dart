import 'dart:math';

import 'package:mineral/api.dart';

Future<void> main() async {
  // #region on_error
  final client = ClientBuilder().build();

  client.onCommandError = (CommandFailure failure) {
    client.logger.error(
      'Command "${failure.commandName}" failed: ${failure.error}',
    );
  };
  await client.init();
  // #endregion
}

void declare(Client client) {
  // #region reply
  client.commands.declare((command) {
    command
      ..setName('roll')
      ..setDescription('Roll a die')
      ..addOption(Option.integer(
        name: 'sides',
        description: 'Number of sides',
        required: true,
      ))
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        final sides = options.require<int>('sides');

        if (sides < 2) {
          await ctx.interaction.reply(
            builder: MessageBuilder.text('A die needs at least 2 sides.'),
            ephemeral: true,
          );
          return;
        }

        final result = Random().nextInt(sides) + 1;
        await ctx.interaction.reply(
          builder: MessageBuilder.text('You rolled $result.'),
        );
      });
  });
  // #endregion
}

// #region catch
Future<void> kick(GuildCommandContext ctx, CommandOptions options) async {
  final member = options.require<Member>('member');

  try {
    await member.kick(reason: 'Requested by ${ctx.member.username}');
  } on Exception {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('I could not kick ${member.username}.'),
      ephemeral: true,
    );
    rethrow;
  }

  await ctx.interaction.reply(
    builder: MessageBuilder.text('${member.username} was kicked.'),
  );
}
// #endregion

// #region code
Future<void> warn(GuildCommandContext ctx, Member target) async {
  final dm = await target.createDm();

  try {
    await dm.send(MessageBuilder.text('Warning'));
  } on HttpStatusException catch (error) {
    if (error.code != 50007) {
      rethrow;
    }
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ce membre refuse les messages privés.'),
      ephemeral: true,
    );
  }
}
// #endregion
