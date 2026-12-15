import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';

final class SuggestionModal implements InteractiveModal<Map<String, dynamic>> {
  @override
  String get customId => 'suggestion';

  @override
  ModalBuilder build() => ModalBuilder(customId)
    ..setTitle('Suggestion')
    ..addTextInput(customId: 'idea', label: 'Your idea', isRequired: true);

  @override
  Future<void> handle(ModalContext ctx, Map<String, dynamic> values) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Received: ${values['idea']}'),
      ephemeral: true,
    );
  }
}
