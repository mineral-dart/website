import 'package:mineral/api.dart';
import 'package:mineral_cache/providers/redis.dart';

Future<void> cache(Guild guild, String memberId) async {
  // #region cache
  final client = ClientBuilder()
      .setCache(RedisProvider.fromEnvironment)
      .build();
  await client.init();

  final member = await guild.members.get(memberId, force: true);
  // #endregion
  print(member);
}
