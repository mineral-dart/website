import 'package:mineral/api.dart';


ModalBuilder modalWithMenus() {
  // #region menus
  final modal = ModalBuilder('submit_ticket')
    ..setTitle('Ouvrir un ticket')
    ..addSelectMenu(
      label: 'Gravité',
      menu: SelectMenu.text('severity', [
        SelectMenuOption(label: 'Faible', value: 'low'),
        SelectMenuOption(label: 'Haute', value: 'high'),
      ]),
    )
    ..addSelectMenu(
      label: 'Membre concerné',
      menu: SelectMenu.user('target_user_select'),
      description: 'Facultatif',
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
        'Gravité : ${severity.join()}, membres : ${members.length}',
      ),
      ephemeral: true,
    );
  }, customId: 'submit_ticket');
  // #endregion
}
