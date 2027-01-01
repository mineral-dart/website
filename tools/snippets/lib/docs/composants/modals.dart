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

ModalBuilder modalWithChoices() {
  // #region choices
  final modal = ModalBuilder('submit_ticket')
    ..setTitle('Ouvrir un ticket')
    ..addRadioGroup(
      customId: 'priority',
      label: 'Priorité',
      options: [
        RadioGroupOption(label: 'Normale', value: 'normal', isDefault: true),
        RadioGroupOption(label: 'Urgente', value: 'urgent'),
      ],
    )
    ..addCheckboxGroup(
      customId: 'areas',
      label: 'Zones concernées',
      options: [
        CheckboxGroupOption(label: 'Salons', value: 'channels'),
        CheckboxGroupOption(label: 'Rôles', value: 'roles'),
        CheckboxGroupOption(label: 'Bots', value: 'bots'),
      ],
      minValues: 1,
      maxValues: 2,
    )
    ..addCheckbox(
      customId: 'notify',
      label: 'Me prévenir des réponses',
      isDefault: true,
    )
    ..addFileUpload(
      customId: 'proofs',
      label: 'Captures d\'écran',
      description: 'Facultatif',
      minValues: 0,
      maxValues: 3,
      isRequired: false,
      fileTypes: ['image'],
    );
  // #endregion
  return modal;
}

ModalBuilder modalWithOptionalSelect() {
  // #region optional_select
  final modal = ModalBuilder('submit_ticket')
    ..setTitle('Ouvrir un ticket')
    ..addSelectMenu(
      label: 'Membre concerné',
      menu: SelectMenu.user('target_user_select'),
      isRequired: false,
    );
  // #endregion
  return modal;
}

void registerValues(Client client) {
  // #region submit_values
  client.events.guild.modalSubmit<Map<String, dynamic>>((ctx, data) async {
    final priority = data['priority'] as String?;
    final areas = data['areas'] as List<String>;
    final notify = data['notify'] as bool;
    final proofs = data['proofs'] as List<Attachment>;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Priorité : $priority, zones : ${areas.join(', ')}, '
        'notification : $notify, ${proofs.length} fichier(s).',
      ),
      ephemeral: true,
    );
  }, customId: 'submit_ticket');
  // #endregion
}

ModalBuilder modalWithColor() {
  // #region color_picker
  final modal = ModalBuilder('theme')
    ..setTitle('Choisir un thème')
    ..addColorPicker(
      customId: 'accent',
      label: 'Couleur d\'accent',
      defaultColor: Color.amber_500,
      isRequired: false,
    );
  // #endregion
  return modal;
}

void registerColor(Client client) {
  // #region color_submit
  client.events.guild.modalSubmit<Map<String, dynamic>>((ctx, data) async {
    final accent = data['accent'] as Color?;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        accent == null ? 'Aucune couleur.' : 'Couleur : ${accent.toInt()}',
      ),
      ephemeral: true,
    );
  }, customId: 'theme');
  // #endregion
}
