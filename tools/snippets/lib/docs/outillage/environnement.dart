import 'package:mineral/api.dart';

// #region schema
final class BotEnv implements DefineEnvironment {
  static final String guildId = 'GUILD_ID';
  static final String welcomeEnabled = 'WELCOME_ENABLED';

  @override
  final Map<String, EnvSchema> schema = {
    guildId: env.string(),
    welcomeEnabled: env.boolean().optional(),
  };
}
// #endregion

Future<void> main() async {
  // #region define
  final client = ClientBuilder().build();

  env.defineOf(BotEnv.new);

  final guildId = env.get<String>(BotEnv.guildId);
  final welcomeEnabled = env.get<bool>(
    BotEnv.welcomeEnabled,
    defaultValue: false,
  );

  await client.init();
  // #endregion

  client.logger.info('$guildId $welcomeEnabled');
}

void readAppEnv() {
  // #region app_env
  final dartEnv = env.get<DartEnv>(AppEnv.dartEnv);

  if (dartEnv == DartEnv.production) {
    // ...
  }
  // #endregion
}
