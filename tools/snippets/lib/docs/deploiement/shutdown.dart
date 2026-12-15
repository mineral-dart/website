import 'dart:io';

import 'package:mineral/api.dart';

Future<void> main() async {
  // #region shutdown
  final client = ClientBuilder().build();

  Future<void> shutdown(ProcessSignal signal) async {
    await client.dispose();
    exit(0);
  }

  ProcessSignal.sigint.watch().listen(shutdown);
  ProcessSignal.sigterm.watch().listen(shutdown);

  await client.init();
  // #endregion
}
