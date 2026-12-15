import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

// #region open
final class ReportButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'open_report';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final modal = ModalBuilder('submit_report')
      ..setTitle('Signaler un problème')
      ..addText('Le signalement est transmis aux modérateurs.')
      ..addTextInput(
        customId: 'subject',
        label: 'Sujet',
        placeholder: 'En une phrase',
        maxLength: 100,
        isRequired: true,
      )
      ..addTextInput(
        customId: 'details',
        label: 'Détails',
        style: TextInputStyle.paragraph,
        minLength: 10,
        maxLength: 1000,
        isRequired: true,
      );

    await ctx.interaction.modal(modal);
  }
}
// #endregion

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

// #region submit_class
final class ReportModal extends GuildModalSubmitEvent<Map<String, dynamic>> {
  @override
  String? get customId => 'submit_report';

  @override
  Future<void> handle(GuildModalContext ctx, Map<String, dynamic> data) async {
    final subject = data['subject'] as String;
    final details = data['details'] as String;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Merci ${ctx.member.username}. Sujet : $subject (${details.length} caractères).',
      ),
      ephemeral: true,
    );
  }
}
// #endregion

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
