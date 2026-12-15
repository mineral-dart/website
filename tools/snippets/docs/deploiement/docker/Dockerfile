FROM dart:3.14.3 AS build
WORKDIR /app
COPY pubspec.* ./
RUN dart pub get
COPY . .
RUN dart pub get --offline
RUN dart compile exe bin/mon_bot.dart -o bin/mon_bot

FROM scratch
COPY --from=build /runtime/ /
COPY --from=build /app/bin/mon_bot /app/mon_bot
WORKDIR /app
ENV DART_ENV=production
USER 10001:10001
CMD ["/app/mon_bot"]
