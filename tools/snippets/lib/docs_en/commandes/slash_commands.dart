import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/ping/ping_command.dart';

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
          GuildCommandContext(:final guild) => 'in ${guild.name}',
          GlobalCommandContext() => 'in a direct message',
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
          GuildCommandContext(:final guild) => 'in ${guild.name}',
          GlobalCommandContext() => 'in a direct message',
          _ => 'here',
        };

        await ctx.interaction.reply(
          builder: MessageBuilder.text('Mineral bot, running $where.'),
        );
      });
  });
  // #endregion
}
