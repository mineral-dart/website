import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/requests/accept_request_button.dart';

Future<void> sendButtons(GuildCommandContext ctx) async {
  // #region send
  final message = MessageBuilder.text('Approve the request?')
    ..addButtons([
      Button.success('request_accept', label: 'Accept'),
      Button.danger('request_refuse', label: 'Decline'),
    ]);

  await ctx.interaction.reply(builder: message);
  // #endregion
}

MessageBuilder buttonStyles() {
  // #region styles
  final message = MessageBuilder.text('All the styles')
    ..addButtons([
      Button.primary('primary', label: 'Primary'),
      Button.secondary('secondary', label: 'Secondary'),
      Button.success('success', label: 'Success'),
      Button.danger('danger', label: 'Danger'),
    ])
    ..addButton(
      Button.secondary(
        'archived',
        label: 'Archived',
        emoji: PartialEmoji.fromUnicode('📦'),
        disabled: true,
      ),
    )
    ..addButton(
      Button.link('https://github.com/mineral-dart/mineral', label: 'GitHub'),
    );
  // #endregion
  return message;
}

Future<void> registerClass() async {
  // #region register
  final client = ClientBuilder().build();

  client.register(AcceptRequestButton.new);
  await client.init();
  // #endregion
}

void registerFunctional(Client client) {
  // #region functional
  client.events.guild.buttonClick((ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Request declined.'),
      ephemeral: true,
    );
  }, customId: 'request_refuse');
  // #endregion
}

MessageBuilder ticketMessage() {
  // #region overflow
  final message = MessageBuilder.text('Ticket 42')
    ..addButtons(
      [Button.success('ticket:take', label: 'Take')],
      overflowMenu: OverflowMenu([
        MenuActionItem('ticket:rename', label: 'Rename'),
        MenuActionItem.danger('ticket:delete', label: 'Delete'),
        MenuActionItem.link('https://example.com/help', label: 'Help'),
      ]),
    );
  // #endregion
  return message;
}

void registerOverflow(Client client) {
  // #region overflow_click
  client.events.guild.buttonClick((ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Ticket deleted.'),
      ephemeral: true,
    );
  }, customId: 'ticket:delete');
  // #endregion
}

MessageBuilder groupedMenu() {
  // #region overflow_groups
  final message = MessageBuilder.text('Ticket 42')
    ..addOverflowMenu(
      OverflowMenu.groups([
        OverflowMenuGroup(label: 'Editing', [
          MenuActionItem('ticket:rename', label: 'Rename'),
        ]),
        OverflowMenuGroup([
          MenuActionItem.danger('ticket:delete', label: 'Delete'),
        ]),
      ]),
    );
  // #endregion
  return message;
}
