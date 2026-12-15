// #region intent_value
import 'dart:io';

import 'package:mineral/api.dart';

void main() {
  stdout.writeln(Intent.guilds | Intent.guildMessages | Intent.messageContent);
}
// #endregion
