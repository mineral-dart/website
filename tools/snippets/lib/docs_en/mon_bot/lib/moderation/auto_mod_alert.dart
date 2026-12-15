import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

final class AutoModAlert extends GuildRuleExecutionEvent {
  @override
  Future<void> handle(RuleExecution execution) async {
    final channel = await execution.guild.channels.resolveSystemChannel();
    await channel?.send(
      MessageBuilder.text(
        'AutoMod blocked a message from ${execution.member} '
        '(keyword: ${execution.matchedKeyword})',
      ),
    );
  }
}
