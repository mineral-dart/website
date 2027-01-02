import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class ReportModal extends GuildModalSubmitEvent {
  @override
  String? get customId => 'submit_report';

  @override
  Future<void> handle(GuildModalContext ctx, ModalValues values) async {
    final subject = values.require<String>('subject');
    final details = values.require<String>('details');

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Thanks ${ctx.member.username}. Subject: $subject (${details.length} characters).',
      ),
      ephemeral: true,
    );
  }
}
