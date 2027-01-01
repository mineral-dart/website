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
          db: 1,
          keyPrefix: 'my-bot:',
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

// #region redis_transport
final class RecordingTransport implements RedisTransport {
  final RedisTransport inner;
  final List<List<Object?>> sent = [];

  RecordingTransport(this.inner);

  @override
  Future<void> connect(String host, int port, {required bool tls}) =>
      inner.connect(host, port, tls: tls);

  @override
  Future<dynamic> send(List<Object?> command) {
    sent.add(command);
    return inner.send(command);
  }

  @override
  Future<void> close() => inner.close();
}
// #endregion

Future<void> redisTransport() async {
  // #region redis_transport_use
  final client = ClientBuilder()
      .setCache(
        (_) => RedisProvider(
          host: '127.0.0.1',
          port: 6379,
          transport: RecordingTransport(SocketRedisTransport()),
        ),
      )
      .build();
  await client.init();
  // #endregion
}

Future<void> redisStorage() async {
  // #region redis_storage
  final client = ClientBuilder()
      .setCache(RedisProvider.fromEnvironment)
      .setStorage(RedisStorage.fromEnvironment)
      .build();
  await client.init();
  // #endregion
}

Future<void> redisStoragePrefix() async {
  // #region redis_storage_prefix
  final client = ClientBuilder()
      .setStorage(
        (env) => RedisStorage.fromEnvironment(env, keyPrefix: 'my-bot:'),
      )
      .build();
  await client.init();
  // #endregion
}
