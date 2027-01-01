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

ModalBuilder modalWithChoices() {
  // #region choices
  final modal = ModalBuilder('submit_ticket')
    ..setTitle('Open a ticket')
    ..addRadioGroup(
      customId: 'priority',
      label: 'Priority',
      options: [
        RadioGroupOption(label: 'Normal', value: 'normal', isDefault: true),
        RadioGroupOption(label: 'Urgent', value: 'urgent'),
      ],
    )
    ..addCheckboxGroup(
      customId: 'areas',
      label: 'Affected areas',
      options: [
        CheckboxGroupOption(label: 'Channels', value: 'channels'),
        CheckboxGroupOption(label: 'Roles', value: 'roles'),
        CheckboxGroupOption(label: 'Bots', value: 'bots'),
      ],
      minValues: 1,
      maxValues: 2,
    )
    ..addCheckbox(
      customId: 'notify',
      label: 'Notify me of replies',
      isDefault: true,
    )
    ..addFileUpload(
      customId: 'proofs',
      label: 'Screenshots',
      description: 'Optional',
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
    ..setTitle('Open a ticket')
    ..addSelectMenu(
      label: 'Affected member',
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
        'Priority: $priority, areas: ${areas.join(', ')}, '
        'notification: $notify, ${proofs.length} file(s).',
      ),
      ephemeral: true,
    );
  }, customId: 'submit_ticket');
  // #endregion
}

ModalBuilder modalWithColor() {
  // #region color_picker
  final modal = ModalBuilder('theme')
    ..setTitle('Choose a theme')
    ..addColorPicker(
      customId: 'accent',
      label: 'Accent color',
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
        accent == null ? 'No color.' : 'Color: ${accent.toInt()}',
      ),
      ephemeral: true,
    );
  }, customId: 'theme');
  // #endregion
}
