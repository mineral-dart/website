import 'package:mineral/api.dart';

import 'ping_command.dart';

// #region main
void main() async {
  final client = ClientBuilder()
    .setIntent(Intent.allNonPrivileged)
    .build();

  client.register(PingCommand.new);
  await client.init();
}
// #endregion
