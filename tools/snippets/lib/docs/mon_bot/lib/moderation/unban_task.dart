import 'package:mineral/api.dart';

final class UnbanTask extends TaskHandler {
  final Client client;

  UnbanTask(this.client);

  @override
  String get name => 'unban';

  @override
  Future<void> handle(ScheduledTask task) async {
    final guild = await client.rest.guild.get(
      task.data['guild'] as String,
      false,
    );
    await guild.bans.remove(
      Snowflake.parse(task.data['user']),
      reason: 'Bannissement temporaire terminé',
    );
  }
}
