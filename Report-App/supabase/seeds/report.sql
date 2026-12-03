CREATE TABLE "public"."report" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "name"       character varying NOT NULL,
  "brand"      TEXT UNIQUE NOT NULL,
  "device"   character varying NOT NULL,
  "active"   INT NOT NULL,
  "placa"   character varying NOT NULL,
  "comentarios"  character varying NOT NULL,
  "url_image"  character varying NOT NULL,
  CONSTRAINT "report_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."report"
  ENABLE ROW LEVEL SECURITY;

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."report" TO "anon", "authenticated";

REVOKE ALL ON TABLE "public"."report" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."report" TO "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."report" TO "service_role";
