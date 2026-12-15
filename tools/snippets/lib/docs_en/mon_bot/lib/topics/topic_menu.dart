import 'package:mineral/api.dart';
import 'package:mineral/contracts.dart';

final class TopicMenu implements InteractiveSelectMenu {
  @override
  String get customId => 'topic';

  @override
  SelectMenu build() => SelectMenu.text(customId, [
    SelectMenuOption(label: 'Announcements', value: 'news'),
    SelectMenuOption(label: 'Help', value: 'help'),
  ]);

  @override
  Future<void> handle(SelectContext ctx, covariant List<String> values) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Topics: ${values.join(', ')}'),
      ephemeral: true,
    );
  }
}
