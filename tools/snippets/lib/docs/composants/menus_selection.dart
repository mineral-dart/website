import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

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
        description: 'Avec ou sans Deno',
      ),
    ],
    placeholder: 'Vos langages',
    minValues: 1,
    maxValues: 2,
  );

  final message = MessageBuilder.text('Quels langages utilisez-vous ?')
    ..addSelectMenu(menu);

  await ctx.interaction.reply(builder: message);
  // #endregion
}

MessageBuilder entityMenus() {
  // #region entity_menus
  final message = MessageBuilder()
    ..addSelectMenu(SelectMenu.user('pick_member', placeholder: 'Un membre'))
    ..addSelectMenu(
      SelectMenu.role('pick_roles', placeholder: 'Des rôles', maxValues: 3),
    )
    ..addSelectMenu(
      SelectMenu.channel(
        'pick_channel',
        placeholder: 'Un salon textuel',
        channelTypes: [ChannelType.guildText],
      ),
    )
    ..addSelectMenu(SelectMenu.mentionable('pick_mention'));
  // #endregion
  return message;
}

// #region text_class
final class PickLanguageMenu extends GuildTextSelectEvent {
  @override
  String? get customId => 'pick_language';

  @override
  Future<void> handle(GuildSelectContext ctx, List<String> values) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Choix : ${values.join(', ')}'),
      ephemeral: true,
    );
  }
}
// #endregion

void registerFunctional(Client client) {
  // #region role_functional
  client.events.guild.selectRole((ctx, roles) async {
    final names = roles.map((role) => role.name).join(', ');

    await ctx.interaction.reply(
      builder: MessageBuilder.text('Rôles choisis : $names'),
      ephemeral: true,
    );
  }, customId: 'pick_roles');
  // #endregion
}

// #region context
final class PickChannelMenu extends GuildChannelSelectEvent {
  @override
  String? get customId => 'pick_channel';

  @override
  Future<void> handle(
    GuildSelectContext ctx,
    List<GuildChannel> channels,
  ) async {
    final member = await ctx.resolveMember();
    final guild = await ctx.resolveServer();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        '${member?.username} a choisi ${channels.first.name} sur ${guild?.name}.',
      ),
      ephemeral: true,
    );
  }
}
// #endregion

// #region mentionable
final class PickMentionMenu extends GuildMentionableSelectEvent {
  @override
  String? get customId => 'pick_mention';

  @override
  Future<void> handle(
    GuildSelectContext ctx,
    List<dynamic> mentionables,
  ) async {
    final users = mentionables.whereType<User>().length;
    final roles = mentionables.whereType<Role>().length;

    await ctx.interaction.reply(
      builder: MessageBuilder.text('$users utilisateur(s), $roles rôle(s).'),
      ephemeral: true,
    );
  }
}

// #endregion
