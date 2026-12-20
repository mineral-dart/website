// Generates the Markdown tables of apps/docs/.../guides/default/<locale>/events/liste.mdx
// by reading the event contracts and buckets of the local core checkout.
//
// Usage (from tools/snippets):
//   dart run tool/events_table.dart              # French page (fr/events/liste.mdx)
//   dart run tool/events_table.dart --locale en  # English page (en/events/liste.mdx)
import 'dart:io';

const _eventsDir = '../../../core/packages/core/lib/src/domains/events';

const _headers = {
  'fr': '| Classe | Méthode | Arguments du handler |',
  'en': '| Class | Method | Handler arguments |',
};

final class Contract {
  final String className;
  final String event;
  final String arguments;

  Contract(this.className, this.event, this.arguments);
}

final class BucketMethod {
  final String name;
  final String event;
  final String arguments;
  final bool acceptsCustomId;

  BucketMethod(this.name, this.event, this.arguments, this.acceptsCustomId);
}

String _normalize(String value) => value
    .replaceAll(RegExp(r'\s+'), ' ')
    .replaceAll(RegExp(r',\s*$'), '')
    .replaceAll('( ', '(')
    .replaceAll(' )', ')')
    .trim();

List<Contract> _readContracts(String file) {
  final source = File('$_eventsDir/contracts/$file').readAsStringSync();
  final pattern = RegExp(
    r'abstract class (\w+)(?:<\w+>)?\s+extends BaseListenableEvent\s*\{'
    r'.*?Event get event => Event\.(\w+);'
    r'.*?FutureOr<void> handle\((.*?)\);',
    dotAll: true,
  );

  final contracts = [
    for (final match in pattern.allMatches(source))
      Contract(match[1]!, match[2]!, _normalize(match[3]!)),
  ];

  final declared = RegExp(
    r'^abstract class ',
    multiLine: true,
  ).allMatches(source).length;
  if (declared != contracts.length) {
    stderr.writeln(
      '$file: $declared abstract classes declared, '
      '${contracts.length} parsed as event contracts',
    );
  }

  return contracts;
}

Map<String, BucketMethod> _readBucket(String file) {
  final source = File('$_eventsDir/$file').readAsStringSync();
  final methods = <String, BucketMethod>{};

  for (final chunk in source.split(RegExp(r'\n  void ')).skip(1)) {
    final name = RegExp(r'^(\w+)').firstMatch(chunk)![1]!;
    final event = RegExp(r'Event\.(\w+)').firstMatch(chunk)?[1];
    final signature = RegExp(
      r'FutureOr<void> Function\((.*?)\)\s*handle',
      dotAll: true,
    ).firstMatch(chunk);

    if (event == null || signature == null) {
      continue;
    }

    methods[event] = BucketMethod(
      name,
      event,
      _normalize(signature[1]!),
      RegExp(r'String\? customId\b').hasMatch(chunk),
    );
  }

  return methods;
}

String _table(
  List<Contract> contracts,
  Map<String, BucketMethod> bucket,
  String prefix,
  String header,
) {
  final buffer = StringBuffer()
    ..writeln(header)
    ..writeln('| --- | --- | --- |');

  for (final contract in contracts) {
    final method = bucket[contract.event];
    if (method != null && method.arguments != contract.arguments) {
      stderr.writeln(
        'Signature mismatch for ${contract.className}: '
        'contract (${contract.arguments}) vs bucket (${method.arguments})',
      );
    }

    final methodCell = switch (method) {
      null => '—',
      BucketMethod(:final name, acceptsCustomId: true) =>
        '`$prefix$name` (`customId`)',
      BucketMethod(:final name) => '`$prefix$name`',
    };

    buffer.writeln(
      '| `${contract.className}` | $methodCell | `${contract.arguments}` |',
    );
  }

  return buffer.toString();
}

void main(List<String> args) {
  final localeIndex = args.indexOf('--locale');
  final locale = localeIndex >= 0 && localeIndex + 1 < args.length
      ? args[localeIndex + 1]
      : 'fr';
  final header = _headers[locale];
  if (header == null) {
    stderr.writeln(
      'Unknown locale "$locale", expected one of ${_headers.keys}',
    );
    exit(64);
  }

  final common = _readContracts('common_events.dart');
  final guild = [
    ..._readContracts('guild_events.dart'),
    ..._readContracts('voice_status_events.dart'),
  ];
  final private = _readContracts('private_events.dart');

  stdout
    ..writeln('<!-- common: ${common.length} -->')
    ..writeln(
      _table(common, _readBucket('event_bucket.dart'), 'events.', header),
    )
    ..writeln('<!-- guild: ${guild.length} -->')
    ..writeln(
      _table(
        guild,
        _readBucket('buckets/guild_bucket.dart'),
        'events.guild.',
        header,
      ),
    )
    ..writeln('<!-- private: ${private.length} -->')
    ..writeln(
      _table(
        private,
        _readBucket('buckets/private_bucket.dart'),
        'events.private.',
        header,
      ),
    );
}
