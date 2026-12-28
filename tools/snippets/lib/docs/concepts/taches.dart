import 'package:mineral/api.dart';
import 'package:mineral/services.dart';

import 'package:mineral_landing_snippets/docs/mon_bot/lib/moderation/unban_task.dart';

Future<void> storage() async {
  // #region storage
  final client = ClientBuilder()
      .setStorage((env) => FileStorage('data/bot.json'))
      .build();

  client.register<UnbanTask>(() => UnbanTask(client));
  await client.init();
  // #endregion
}

Future<void> temporaryBan(Client client, Member member) async {
  // #region after
  await member.ban(reason: 'Banni pour 7 jours');

  await client.scheduler.after(
    const Duration(days: 7),
    'unban',
    id: 'unban-${member.guildId}-${member.id}',
    data: {'guild': member.guildId.value, 'user': member.id.value},
  );
  // #endregion
}

Future<void> manage(Client client, Member member) async {
  // #region cancel
  final waiting = await client.scheduler.pending(name: 'unban');
  print(waiting.map((task) => task.runAt));

  await client.scheduler.cancel('unban-${member.guildId}-${member.id}');
  // #endregion
}

void function(Client client) {
  // #region handle
  client.scheduler.handle('reminder', (task) async {
    final user = await client.rest.user.get(
      task.data['user'] as String,
      false,
    );
    final dm = await user?.createDm();
    await dm?.send(MessageBuilder.text('Rappel : ${task.data['text']}'));
  });
  // #endregion
}

void recurring(Client client) {
  // #region recurring
  client.scheduler
    ..every(const Duration(minutes: 10), () async {
      client.logger.info('Nettoyage terminé.');
    }, name: 'cleanup')
    ..daily(hour: 9, name: 'morning', run: () async {});
  // #endregion
}

void errors(Client client) {
  // #region errors
  client.scheduler.onTaskError = (task, error, stackTrace) {
    client.logger.error('La tâche ${task.name} a échoué : $error');
  };
  // #endregion
}
