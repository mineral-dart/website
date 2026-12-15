import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class AutoModAlert extends GuildRuleExecutionEvent {
  @override
  Future<void> handle(RuleExecution execution) async {
    final channel = await execution.guild.channels.resolveSystemChannel();
    await channel?.send(
      MessageBuilder.text(
        'AutoMod a bloqué un message de ${execution.member} '
        '(mot-clé : ${execution.matchedKeyword})',
      ),
    );
  }
}
