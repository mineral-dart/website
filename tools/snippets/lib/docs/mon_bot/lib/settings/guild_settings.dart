import 'package:mineral/api.dart';

final class BotSettings {
  final Snowflake? logChannelId;

  const BotSettings({this.logChannelId});

  factory BotSettings.fromJson(Map<String, dynamic> json) =>
      BotSettings(logChannelId: Snowflake.nullable(json['logChannelId']));

  Map<String, dynamic> toJson() => {'logChannelId': logChannelId?.value};
}
