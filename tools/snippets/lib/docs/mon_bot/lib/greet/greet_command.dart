import 'dart:io';

import 'package:mineral/api.dart';

final class GreetCommand implements CommandDefinition {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    final member = options.require<Member>('member');
    final tone = options.require<String>('tone');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('$tone, ${member.username}!'),
    );
  }

  @override
  CommandDefinitionBuilder build() {
    return CommandDefinitionBuilder()
      ..using(File('commands/greet.json'))
      ..setHandler('greet', handle);
  }
}
