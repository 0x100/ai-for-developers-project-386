import "@typespec/http";

using TypeSpec.Http;

@service(#{ title: "Созвон" })
@route("/api")
namespace Calendar;

model EventType {
  @pattern("^[a-z0-9-]{1,40}$")
  id: string;
  @minLength(1)
  @maxLength(80)
  title: string;
  @minLength(1)
  @maxLength(300)
  description: string;
  @minValue(1)
  @maxValue(540)
  durationMinutes: int32;
}

@route("/event-types")
@get op listEventTypes(): EventType[];
