import 'package:mineral/api.dart';

// #region bot_env
final class BotEnv implements DefineEnvironment {
  static final String supportChannel = 'SUPPORT_CHANNEL_ID';

  @override
  final Map<String, EnvSchema> schema = {
    supportChannel: env.string(),
  };
}
// #endregion

void load() {
  // #region bot_env_use
  env.defineOf(BotEnv.new);
  final channelId = env.get<String>(BotEnv.supportChannel);
  // #endregion
  print(channelId);
}
