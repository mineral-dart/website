import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';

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
