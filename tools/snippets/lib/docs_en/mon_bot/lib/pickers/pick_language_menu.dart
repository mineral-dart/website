import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class PickLanguageMenu extends GuildTextSelectEvent {
  @override
  String? get customId => 'pick_language';

  @override
  Future<void> handle(GuildSelectContext ctx, List<String> values) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Selected: ${values.join(', ')}'),
      ephemeral: true,
    );
  }
}
