import 'package:mineral/api.dart';

abstract interface class CounterStateContract implements GlobalState<int> {}

final class CounterState implements CounterStateContract {
  @override
  int state = 0;
}
