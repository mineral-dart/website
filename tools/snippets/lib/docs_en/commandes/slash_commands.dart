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
          GuildCommandContext(:final guildId) => 'in server $guildId',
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
          GuildCommandContext(:final guildId) => 'in server $guildId',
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

void registerDefaultPermissions(Client client) {
  // #region default_permissions
  client.commands.declare((command) {
    command
      ..setName('ban')
      ..setDescription('Ban a member')
      ..setDefaultPermissions([Permission.banMembers])
      ..addOption(
        Option.user(name: 'member', description: 'Member', required: true),
      )
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        final member = options.require<Member>('member');
        await member.ban();

        await ctx.interaction.reply(
          builder: MessageBuilder.text('${member.username} was banned.'),
          ephemeral: true,
        );
      });
  });
  // #endregion
}

void registerChannelPermissions(Client client) {
  // #region channel_permissions
  client.commands.declare((command) {
    command
      ..setName('announce')
      ..setDescription('Post an announcement')
      ..addOption(
        Option.channel(
          name: 'channel',
          description: 'Where to post',
          required: true,
          channels: [ChannelType.guildText],
        ),
      )
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        final channel = options.require<GuildTextChannel>('channel');
        final permissions = ctx.channelPermissions[channel.id];

        if (!(permissions?.bot?.has(Permission.sendMessages) ?? false)) {
          await ctx.interaction.reply(
            builder: MessageBuilder.text('I cannot write in ${channel.name}.'),
            ephemeral: true,
          );
          return;
        }

        await channel.send(MessageBuilder.text('Announcement'));
        await ctx.interaction.reply(
          builder: MessageBuilder.text('Posted.'),
          ephemeral: true,
        );
      });
  });
  // #endregion
}

void registerFollowup(Client client) {
  // #region followup
  client.commands.declare((command) {
    command
      ..setName('report')
      ..setDescription('Build a report')
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.reply(builder: MessageBuilder.text('Working...'));

        await ctx.interaction.followup(builder: MessageBuilder.text('Step 1'));
        await ctx.interaction.editFollowup(
          builder: MessageBuilder.text('Report ready.'),
        );
      });
  });
  // #endregion
}

void registerDeferred(Client client) {
  // #region deferred
  client.commands.declare((command) {
    command
      ..setName('roles')
      ..setDescription('Count the roles of the server')
      ..setHandle((GuildCommandContext ctx, CommandOptions options) async {
        await ctx.interaction.wait(ephemeral: false);

        final guild = await ctx.resolveServer();
        final roles = await guild.roles.fetch();
        await ctx.interaction.editReply(
          builder: MessageBuilder.text(
            'This server has ${roles.length} roles.',
          ),
        );
      });
  });
  // #endregion
}
