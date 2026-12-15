import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

// #region feedback_button
final class FeedbackButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'open_feedback';

  @override
  Future<void> handle(ctx) async {
    await ctx.interaction.reply(
      builder: MessageBuilder.text('Thanks for your feedback!'),
    );
  }
}
// #endregion
