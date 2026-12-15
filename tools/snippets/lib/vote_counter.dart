import 'package:mineral/api.dart';
import 'package:mineral/container.dart';

// #region vote_counter
abstract interface class VoteCounterContract
    implements GlobalState<Map<String, int>> {
  void voteYes();
  void voteNo();
}
// #endregion

final class VoteCounter implements VoteCounterContract {
  int _yes = 0;
  int _no = 0;

  @override
  Map<String, int> get state => {'yes': _yes, 'no': _no};

  @override
  void voteYes() => _yes++;

  @override
  void voteNo() => _no++;
}

void register(Client client) {
  // #region vote_counter_register
  client.register<VoteCounterContract>(VoteCounter.new);
  // #endregion
}

final class VoteYes with State {
  void vote() {
    // #region vote_counter_read
    // in any class `with State`
    state.read<VoteCounterContract>().voteYes();
    // #endregion
  }
}
