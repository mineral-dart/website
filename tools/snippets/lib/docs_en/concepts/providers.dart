import 'dart:io';

import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/poll/poll_provider.dart';
import 'package:mineral_landing_snippets/docs_en/mon_bot/lib/welcome/welcome_provider.dart';

Future<void> registerProviders() async {
  // #region register
  final client = ClientBuilder()
      .registerProvider(WelcomeProvider.new)
      .registerProvider(PollProvider.new)
      .build();
  await client.init();
  // #endregion
}

Future<void> disposeOnSignal() async {
  // #region dispose
  final client = ClientBuilder()
      .registerProvider(WelcomeProvider.new)
      .registerProvider(PollProvider.new)
      .build();

  ProcessSignal.sigint.watch().listen((_) async {
    await client.dispose();
    exit(0);
  });
  await client.init();
  // #endregion
}
