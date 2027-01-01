import 'package:mineral/api.dart';

Future<void> main() async {
  // #region shutdown
  final client = ClientBuilder().build();
  await client.run();
  // #endregion
}
