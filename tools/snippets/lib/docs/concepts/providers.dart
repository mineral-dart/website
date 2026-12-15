import 'dart:io';

import 'package:mineral/api.dart';
import 'package:mineral/container.dart';
import 'package:mineral/events.dart';

// Supporting stubs: the handlers the providers register.
final class PollCommand implements CommandDeclaration {
  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('poll')
    ..setDescription('Lance un sondage');
}

final class VoteYesButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'poll_vote:yes';

  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}

final class VoteNoButton extends GuildButtonClickEvent {
  @override
  String? get customId => 'poll_vote:no';

  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}

final class WelcomeMember extends GuildMemberAddEvent {
  @override
  Future<void> handle(Member member, Guild guild) async {}
}

// #region poll_provider
final class PollProvider extends Provider {
  final Client _client;

  PollProvider(this._client) {
    _client
      ..register<PollCommand>(PollCommand.new)
      ..register<VoteYesButton>(VoteYesButton.new)
      ..register<VoteNoButton>(VoteNoButton.new);
  }
}
// #endregion

// #region lifecycle
final class WelcomeProvider extends Provider with Logger {
  final Client _client;

  WelcomeProvider(this._client) {
    _client.register<WelcomeMember>(WelcomeMember.new);
  }

  @override
  Future<void> ready() async {
    logger.info('WelcomeProvider : prêt');
  }

  @override
  Future<void> dispose() async {
    logger.info('WelcomeProvider : arrêté');
  }
}
// #endregion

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
