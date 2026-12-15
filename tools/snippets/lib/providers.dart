// Not rendered on the page: exists to compile-check the class names shown in the providers diagram.
import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

import 'member_join_placeholder.dart';

// Supporting stubs: the handlers each provider registers.
final class Ready extends ReadyEvent {
  @override
  Future<void> handle(Bot bot) async {}
}

final class PollCommand implements CommandDeclaration {
  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('poll')
    ..setDescription('Start a poll');
}

final class VoteYesButton extends GuildButtonClickEvent {
  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}

final class VoteNoButton extends GuildButtonClickEvent {
  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}

final class PollResultsButton extends GuildButtonClickEvent {
  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}

final class FeedbackCommand implements CommandDeclaration {
  @override
  CommandDeclarationBuilder build() => CommandDeclarationBuilder()
    ..setName('feedback')
    ..setDescription('Send feedback');
}

final class FeedbackButton extends GuildButtonClickEvent {
  @override
  Future<void> handle(GuildButtonContext ctx) async {}
}

final class FeedbackModal extends GuildModalSubmitEvent<Map<String, String>> {
  @override
  Future<void> handle(GuildModalContext ctx, Map<String, String> data) async {}
}

// #region welcome_provider
final class WelcomeProvider extends Provider {
  final Client _client;

  WelcomeProvider(this._client) {
    _client
      ..register<Ready>(Ready.new)
      ..register<OnMemberJoin>(OnMemberJoin.new);
  }
}
// #endregion

// #region poll_provider
final class PollProvider extends Provider {
  final Client _client;

  PollProvider(this._client) {
    _client
      ..register<PollCommand>(PollCommand.new)
      ..register<VoteYesButton>(VoteYesButton.new)
      ..register<VoteNoButton>(VoteNoButton.new)
      ..register<PollResultsButton>(PollResultsButton.new);
  }
}
// #endregion

// #region feedback_provider
final class FeedbackProvider extends Provider {
  final Client _client;

  FeedbackProvider(this._client) {
    _client
      ..register<FeedbackCommand>(FeedbackCommand.new)
      ..register<FeedbackButton>(FeedbackButton.new)
      ..register<FeedbackModal>(FeedbackModal.new);
  }
}
// #endregion

void main() async {
  // #region providers_main
  final client = ClientBuilder()
      .setIntent(Intent.allNonPrivileged)
      .registerProvider(WelcomeProvider.new)
      .registerProvider(PollProvider.new)
      .registerProvider(FeedbackProvider.new)
      .build();

  await client.init();
  // #endregion
}
