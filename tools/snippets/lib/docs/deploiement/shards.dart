import 'dart:io';

import 'package:mineral/api.dart';
import 'package:mineral_cache/providers/redis.dart';

Future<void> main() async {
  // #region shards
  final process = int.parse(Platform.environment['PROCESS_INDEX']!);

  final client = ClientBuilder()
      .setShards(
        total: 4,
        ids: [process * 2, process * 2 + 1],
        identifyLimiter: RedisIdentifyLimiter.fromEnvironment,
      )
      .setCache(
        (env) => RedisProvider.fromEnvironment(env, keyPrefix: 'bot:$process:'),
      )
      .setStorage(RedisStorage.fromEnvironment)
      .build();
  await client.run();
  // #endregion
}

void primary(Client client) {
  // #region primary
  if (client.isPrimary) {
    client.logger.info('This process has the shard 0');
  }
  // #endregion
}

void everyProcess(Client client) {
  // #region every_process
  client.scheduler.every(
    const Duration(minutes: 10),
    () async {
      client.logger.info('Cache cleaned');
    },
    name: 'cleanup',
    everyProcess: true,
  );
  // #endregion
}
