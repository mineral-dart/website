import 'dart:io';

import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs/deploiement/docker_bot.dart';

// #region main
void main() async {
  final token = File('/run/secrets/discord_token').readAsStringSync().trim();
  final client = ClientBuilder().setToken(token).build();

  client.register(PingCommand.new);
  await client.run();
}
// #endregion
