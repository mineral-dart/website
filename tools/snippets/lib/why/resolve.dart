import 'package:mineral/api.dart';

void resolve(Client client) {
  // #region resolve
  client.events.guild.messageCreate((message) async {
    if (message.authorIsBot) return;

    final member = await message.resolveMember();
    final guild = await message.resolveServer();
    client.logger.info('${member.username} on ${guild.name}');
  });
  // #endregion
}
