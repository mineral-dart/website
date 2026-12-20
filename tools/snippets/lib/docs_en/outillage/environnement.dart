import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/bot_env.dart';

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

Future<void> validated() async {
  // #region validate
  final client = ClientBuilder().validateEnvironmentOf([BotEnv.new]).build();

  final guildId = env.get<String>(BotEnv.guildId);
  await client.init();
  // #endregion

  client.logger.info(guildId);
}
