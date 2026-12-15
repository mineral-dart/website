import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class ReportModal extends GuildModalSubmitEvent<Map<String, dynamic>> {
  @override
  String? get customId => 'submit_report';

  @override
  Future<void> handle(GuildModalContext ctx, Map<String, dynamic> data) async {
    final subject = data['subject'] as String;
    final details = data['details'] as String;

    await ctx.interaction.reply(
      builder: MessageBuilder.text(
        'Merci ${ctx.member.username}. Sujet : $subject (${details.length} caractères).',
      ),
      ephemeral: true,
    );
  }
}
