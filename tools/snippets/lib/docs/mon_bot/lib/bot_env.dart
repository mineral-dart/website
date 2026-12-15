import 'package:mineral/api.dart';

final class BotEnv implements DefineEnvironment {
  static final String guildId = 'GUILD_ID';
  static final String welcomeEnabled = 'WELCOME_ENABLED';

  @override
  final Map<String, EnvSchema> schema = {
    guildId: env.string(),
    welcomeEnabled: env.boolean().optional(),
  };
}
