High-Level Architecture        ┌──────────────────────┐
        │  Client Apps (Web/Mobile)
        └──────────┬───────────┘
                   │
                   ▼
           ┌───────────────┐
           │ API Gateway   │
           └──────┬────────┘
                  │
      ┌───────────┼────────────┐
      ▼           ▼            ▼
 Order Svc   Tracking Svc   User Svc
      │           │            │
      └───────────┴────────────┘
                  │
                  ▼
        ┌──────────────────────┐
        │   Kafka Cluster      │
        │ (Multi-Region Setup) │
        └───────┬─────────────┘
                │
   ┌────────────┼───────────────┐
   ▼            ▼               ▼
Stream Proc   Analytics      ML Pipeline
(Flink)        Engine        (Training)
   │            │               │
   ▼            ▼               ▼
Redis        Data Lake     Feature Store
Cache        (S3/HDFS)      (online/offline)






                 🌎 GLOBAL TRAFFIC
                        │
        ┌───────────────┼────────────────┐
        ▼               ▼                ▼
   US USERS        EU USERS        APAC USERS
        │               │                │
        ▼               ▼                ▼
 ┌────────────┐  ┌────────────┐  ┌────────────┐
 │ API GATEWAY│  │ API GATEWAY│  │ API GATEWAY│
 └──────┬─────┘  └──────┬─────┘  └──────┬─────┘
        │               │                │
        ▼               ▼                ▼
 ┌─────────────────────────────────────────────┐
 │            LOCAL KAFKA CLUSTERS            │
 │                                             │
 │  US CLUSTER        EU CLUSTER      APAC     │
 │  ┌─────────┐       ┌─────────┐    ┌───────┐ │
 │  │Broker A │       │Broker A │    │Broker │ │
 │  │Broker B │       │Broker B │    │ A     │ │
 │  │Broker C │       │Broker C │    │ B     │ │
 │  └─────────┘       └─────────┘    └───────┘ │
 └──────────────┬───────────────┬──────────────┘
                │               │
                ▼               ▼
     ┌──────────────────────────────────┐
     │   MIRRORMAKER 2.0 (REPLICATION) │
     │  (async cross-region sync)     │
     └──────────────┬──────────────────┘
                    │
        ┌───────────┼────────────┐
        ▼           ▼            ▼
   GLOBAL TOPICS REPLICATION LAYER
 (eventual consistency across regions)
