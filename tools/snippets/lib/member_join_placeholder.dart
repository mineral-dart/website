import 'package:mineral/api.dart';
import 'package:mineral/events.dart';
import 'package:mineral/services.dart';

// #region bot_env_rules
final class BotEnv implements DefineEnvironment {
  static final String rulesChannel = 'RULES_CHANNEL_ID';

  @override
  final Map<String, EnvSchema> schema = {
    rulesChannel: env.string(),
  };
}
// #endregion

void load() {
  // #region bot_env_rules_use
  env.defineOf(BotEnv.new);
  // #endregion
}

// #region member_join
final class OnMemberJoin extends GuildMemberAddEvent {
  final _env = EnvPlaceholder(keys: {'RULES_CHANNEL_ID'});

  @override
  Future<void> handle(Member member, Guild guild) async {
    final placeholder = Placeholder(
      identifier: 'member',
      values: {'name': member.username},
    )..merge(_env);

    final text = placeholder.apply(
      'Welcome {{ member.name }}! '
      'Read the rules in <#{{ env.RULES_CHANNEL_ID }}>.',
    );

    final channel = await guild.channels.resolveSystemChannel();
    await channel?.send(MessageBuilder.text(text));
  }
}
// #endregion
