import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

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

// #region class
final class AcceptRequestButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'request_accept';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Demande acceptée.'),
      ephemeral: true,
    );
  }
}
// #endregion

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

// #region message
final class QuoteButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'quote';

  @override
  Future<void> handle(GuildButtonContext ctx) async {
    final message = await ctx.resolveMessage();
    final channel = await ctx.resolveChannel();

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Message ${message.id} du salon ${channel.name} : ${message.content}',
      ),
      ephemeral: true,
    );
  }
}
// #endregion
