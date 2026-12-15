import 'dart:io';

import 'package:mineral/api.dart';

void register(Client client) {
  // #region greet_definition_functional
  client.commands.define((command) {
    command
      ..using(File('commands/greet.yaml'))
      ..setHandler('greet', (GuildCommandContext ctx, CommandOptions options) async {
        final member = options.require<Member>('member');
        final tone = options.require<String>('tone');

        await ctx.interaction.reply(
          builder: MessageBuilder.text('$tone, ${member.username}!'),
        );
      });
  });
  // #endregion
}
