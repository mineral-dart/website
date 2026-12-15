import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs/mon_bot/lib/requests/accept_request_button.dart';

Future<void> sendButtons(GuildCommandContext ctx) async {
  // #region send
  final message = MessageBuilder.text('Valider la demande ?')
    ..addButtons([
      Button.success('request_accept', label: 'Accepter'),
      Button.danger('request_refuse', label: 'Refuser'),
    ]);

  await ctx.interaction.reply(builder: message);
  // #endregion
}

MessageBuilder buttonStyles() {
  // #region styles
  final message = MessageBuilder.text('Tous les styles')
    ..addButtons([
      Button.primary('primary', label: 'Primary'),
      Button.secondary('secondary', label: 'Secondary'),
      Button.success('success', label: 'Success'),
      Button.danger('danger', label: 'Danger'),
    ])
    ..addButton(
      Button.secondary(
        'archived',
        label: 'Archivé',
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
      builder: MessageBuilder.text('Demande refusée.'),
      ephemeral: true,
    );
  }, customId: 'request_refuse');
  // #endregion
}

