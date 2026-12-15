import 'package:mineral/api.dart';
import 'package:mineral/container.dart';
import 'package:mineral/contracts.dart';

// #region button
final class JoinButton implements InteractiveButton {
  @override
  String get customId => 'event_join';

  @override
  Button build() => Button.success(customId, label: 'Je participe');

  @override
  Future<void> handle(ButtonContext ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Inscription enregistrée.'),
      ephemeral: true,
    );
  }
}
// #endregion

Future<void> registerComponents() async {
  // #region register
  final client = ClientBuilder().build();

  client
    ..register(JoinButton.new)
    ..register(SuggestionModal.new)
    ..register(TopicMenu.new);
  await client.init();
  // #endregion
}

Future<void> sendFromClient(Client client, GuildCommandContext ctx) async {
  // #region get
  final button = client.components.get<JoinButton>('event_join');

  final message = MessageBuilder.text('Soirée jeux vendredi.')
    ..addButton(button.build());

  await ctx.interaction.reply(builder: message);
  // #endregion
}

// #region mixin
final class EventAnnouncer with Components {
  MessageBuilder announce(String title) {
    final button = components.get<JoinButton>('event_join');

    return MessageBuilder.text(title)..addButton(button.build());
  }
}
// #endregion

// #region guild_context
final class LocateButton implements InteractiveButton {
  @override
  String get customId => 'locate';

  @override
  Button build() => Button.secondary(customId, label: 'Où suis-je ?');

  @override
  Future<void> handle(ButtonContext ctx) async {
    if (ctx is! GuildButtonContext) {
      return;
    }

    final channel = await ctx.resolveChannel();
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Salon : ${channel.name}'),
      ephemeral: true,
    );
  }
}
// #endregion

// #region modal
final class SuggestionModal implements InteractiveModal<Map<String, dynamic>> {
  @override
  String get customId => 'suggestion';

  @override
  ModalBuilder build() => ModalBuilder(customId)
    ..setTitle('Suggestion')
    ..addTextInput(customId: 'idea', label: 'Votre idée', isRequired: true);

  @override
  Future<void> handle(ModalContext ctx, Map<String, dynamic> values) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Reçu : ${values['idea']}'),
      ephemeral: true,
    );
  }
}
// #endregion

// #region select
final class TopicMenu implements InteractiveSelectMenu {
  @override
  String get customId => 'topic';

  @override
  SelectMenu build() => SelectMenu.text(customId, [
    SelectMenuOption(label: 'Annonces', value: 'news'),
    SelectMenuOption(label: 'Entraide', value: 'help'),
  ]);

  @override
  Future<void> handle(SelectContext ctx, covariant List<String> values) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Sujets : ${values.join(', ')}'),
      ephemeral: true,
    );
  }
}
// #endregion
