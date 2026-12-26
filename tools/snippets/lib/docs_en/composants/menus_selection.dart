import 'package:mineral/api.dart';

Future<void> sendTextMenu(GuildCommandContext ctx) async {
  // #region text_menu
  final menu = SelectMenu.text(
    'pick_language',
    [
      SelectMenuOption(label: 'Dart', value: 'dart'),
      SelectMenuOption(label: 'Rust', value: 'rust'),
      SelectMenuOption(
        label: 'TypeScript',
        value: 'ts',
        description: 'With or without Deno',
      ),
    ],
    placeholder: 'Your languages',
    minValues: 1,
    maxValues: 2,
  );

  final message = MessageBuilder.text('Which languages do you use?')
    ..addSelectMenu(menu);

  await ctx.interaction.reply(builder: message);
  // #endregion
}

MessageBuilder entityMenus() {
  // #region entity_menus
  final message = MessageBuilder()
    ..addSelectMenu(SelectMenu.user('pick_member', placeholder: 'A member'))
    ..addSelectMenu(
      SelectMenu.role('pick_roles', placeholder: 'Some roles', maxValues: 3),
    )
    ..addSelectMenu(
      SelectMenu.channel(
        'pick_channel',
        placeholder: 'A text channel',
        channelTypes: [ChannelType.guildText],
      ),
    )
    ..addSelectMenu(SelectMenu.mentionable('pick_mention'));
  // #endregion
  return message;
}

void registerFunctional(Client client) {
  // #region role_functional
  client.events.guild.selectRole((ctx, roles) async {
    final names = roles.map((role) => role.name).join(', ');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('Selected roles: $names'),
      ephemeral: true,
    );
  }, customId: 'pick_roles');
  // #endregion
}

void registerChannelPermissions(Client client) {
  // #region channel_permissions
  client.events.guild.selectChannel((ctx, channels) async {
    final channel = channels.first;
    final canSend =
        ctx.channelPermissions[channel.id]?.bot?.has(Permission.sendMessages) ??
        false;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        canSend
            ? 'I can write in ${channel.name}.'
            : 'I cannot write in ${channel.name}.',
      ),
      ephemeral: true,
    );
  }, customId: 'pick_channel');
  // #endregion
}
