import 'package:mineral/api.dart';

ModalBuilder modalWithMenus() {
  // #region menus
  final modal = ModalBuilder('submit_ticket')
    ..setTitle('Open a ticket')
    ..addSelectMenu(
      label: 'Severity',
      menu: SelectMenu.text('severity', [
        SelectMenuOption(label: 'Low', value: 'low'),
        SelectMenuOption(label: 'High', value: 'high'),
      ]),
    )
    ..addSelectMenu(
      label: 'Member involved',
      menu: SelectMenu.user('target_user_select'),
      description: 'Optional',
    );
  // #endregion
  return modal;
}

void registerFunctional(Client client) {
  // #region submit_functional
  client.events.guild.modalSubmit<Map<String, dynamic>>((ctx, data) async {
    final severity = data['severity'] as List<String>;
    final members = (data['target_user_select'] as List).whereType<Member>();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Severity: ${severity.join()}, members: ${members.length}',
      ),
      ephemeral: true,
    );
  }, customId: 'submit_ticket');
  // #endregion
}
