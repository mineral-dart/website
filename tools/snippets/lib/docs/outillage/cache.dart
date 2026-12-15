import 'package:mineral/api.dart';
import 'package:mineral/services.dart' hide Logger;
import 'package:mineral_cache/providers/memory.dart';
import 'package:mineral_cache/providers/redis.dart';

Future<void> memory() async {
  // #region memory
  final client = ClientBuilder().setCache(MemoryProvider.new).build();

  await client.init();
  // #endregion
}

Future<void> redisFromEnv() async {
  // #region redis_env
  final client = ClientBuilder()
      .setCache(RedisProvider.fromEnvironment)
      .build();

  await client.init();
  // #endregion
}

Future<void> redisManual() async {
  // #region redis_manual
  final client = ClientBuilder()
      .setCache(
        (_) => RedisProvider(
          host: 'redis.internal',
          port: 6379,
          password: 'votre_mot_de_passe',
          tls: true,
        ),
      )
      .build();

  await client.init();
  // #endregion
}

Future<void> ttl() async {
  // #region ttl
  final client = ClientBuilder()
      .setCache(
        MemoryProvider.new,
        config: CacheConfig(
          ttlPolicy: CacheTtlPolicy.defaults().override({
            'users/': const Duration(minutes: 15),
          }),
          sweeperInterval: const Duration(seconds: 30),
        ),
      )
      .build();

  await client.init();
  // #endregion
}

Future<void> legacy() async {
  // #region legacy
  final client = ClientBuilder()
      .setCache(MemoryProvider.new, config: CacheConfig.legacy())
      .build();

  await client.init();
  // #endregion
}
