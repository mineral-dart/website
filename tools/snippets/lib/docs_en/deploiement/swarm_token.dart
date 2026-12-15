import 'dart:io';

import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/deploiement/docker_bot.dart';

// #region main
void main() async {
  final token = File('/run/secrets/discord_token').readAsStringSync().trim();
  final client = ClientBuilder().setToken(token).build();

  Future<void> shutdown(ProcessSignal signal) async {
    await client.dispose();
    exit(0);
  }

  ProcessSignal.sigint.watch().listen(shutdown);
  ProcessSignal.sigterm.watch().listen(shutdown);
  client.register(PingCommand.new);
  await client.init();
}
// #endregion
