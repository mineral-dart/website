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
  client.events.guild.modalSubmit((ctx, values) async {
    final severity = values.list<String>('severity');
    final members = values.list<Member>('target_user_select');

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
  client.events.guild.modalSubmit((ctx, values) async {
    final priority = values.get<String>('priority');
    final areas = values.list<String>('areas');
    final notify = values.require<bool>('notify');
    final proofs = values.list<Attachment>('proofs');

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
  client.events.guild.modalSubmit((ctx, values) async {
    final accent = values.get<Color>('accent');

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        accent == null ? 'No color.' : 'Color: ${accent.toInt()}',
      ),
      ephemeral: true,
    );
  }, customId: 'theme');
  // #endregion
}
