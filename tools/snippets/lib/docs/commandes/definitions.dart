import 'dart:io';

import 'package:mineral/api.dart';
import 'package:mineral/services.dart' hide Logger;

void functional(Client client) {
  // #region functional
  client.commands.define((command) {
    command
      ..using(File('commands/greet.json'))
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

// #region class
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
// #endregion

void configure(Client client) {
  // #region configure
  client.commands.define((command) {
    command
      ..using(File('commands/greet.json'))
      ..configure<CommandDeclarationBuilder>('greet', (builder) {
        builder.setContext(CommandContextType.global);
      })
      ..setHandler('greet', (CommandContext ctx, CommandOptions options) async {
        final member = options.require<Member>('member');
        final tone = options.require<String>('tone');

        await ctx.interaction.reply(
          builder: MessageBuilder.text('$tone, ${member.username}!'),
        );
      });
  });
  // #endregion
}

void placeholder(Client client) {
  // #region placeholder
  client.commands.define((command) {
    command
      ..using(
        File('commands/ping.json'),
        placeholder: Placeholder(values: {'bot': 'Mineral'}),
      )
      ..setHandler('ping', (GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(builder: MessageBuilder.text('Pong!'));
      });
  });
  // #endregion
}

void envPlaceholder(Client client) {
  // #region env_placeholder
  client.commands.define((command) {
    command
      ..using(
        File('commands/ping.json'),
        placeholder: EnvPlaceholder(keys: {'BOT_NAME'}),
      )
      ..setHandler('ping', (GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(builder: MessageBuilder.text('Pong!'));
      });
  });
  // #endregion
}
