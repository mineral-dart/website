import 'package:mineral/api.dart';

// #region class
final class PingCommand implements CommandDeclaration {
  Future<void> handle(GuildCommandContext ctx, CommandOptions options) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Pong, ${ctx.member.username}!'),
    );
  }

  @override
  CommandDeclarationBuilder build() {
    return CommandDeclarationBuilder()
      ..setName('ping')
      ..setDescription('Reply with pong')
      ..setHandle(handle);
  }
}
// #endregion

Future<void> registerClass() async {
  // #region register
  final client = ClientBuilder().build();

  client.register(PingCommand.new);
  await client.init();
  // #endregion
}

void registerFunctional(Client client) {
  // #region functional
  client.commands.declare((command) {
    command
      ..setName('ping')
      ..setDescription('Reply with pong')
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(
          builder: MessageBuilder.text('Pong, ${ctx.member.username}!'),
        );
      });
  });
  // #endregion
}

void registerGlobal(Client client) {
  // #region global
  client.commands.declare((command) {
    command
      ..setName('about')
      ..setDescription('About this bot')
      ..setContext(CommandContextType.global)
      ..setHandle((CommandContext ctx, CommandOptions options) async {
        final where = switch (ctx) {
          GuildCommandContext(:final guild) => 'on ${guild.name}',
          GlobalCommandContext() => 'in a private message',
          _ => 'here',
        };

        await ctx.interaction.reply(
          builder: MessageBuilder.text('Mineral bot, running $where.'),
        );
      });
  });
  // #endregion
}

void registerContexts(Client client) {
  // #region contexts
  client.commands.declare((command) {
    command
      ..setName('about')
      ..setDescription('About this bot')
      ..setContext(CommandContextType.global)
      ..setIntegrationTypes([
        ApplicationIntegrationType.guildInstall,
        ApplicationIntegrationType.userInstall,
      ])
      ..setInteractionContexts([
        InteractionContextType.guild,
        InteractionContextType.botDm,
      ])
      ..setHandle((CommandContext ctx, CommandOptions options) async {
        final where = switch (ctx) {
          GuildCommandContext(:final guild) => 'on ${guild.name}',
          GlobalCommandContext() => 'in a private message',
          _ => 'here',
        };

        await ctx.interaction.reply(
          builder: MessageBuilder.text('Mineral bot, running $where.'),
        );
      });
  });
  // #endregion
}
