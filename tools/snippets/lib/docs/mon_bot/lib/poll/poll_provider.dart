
import 'package:mineral/api.dart';

import 'poll_command.dart';
import 'vote_no_button.dart';
import 'vote_yes_button.dart';

final class PollProvider extends Provider {
  final Client _client;

  PollProvider(this._client) {
    _client
      ..register<PollCommand>(PollCommand.new)
      ..register<VoteYesButton>(VoteYesButton.new)
      ..register<VoteNoButton>(VoteNoButton.new);
  }
}
