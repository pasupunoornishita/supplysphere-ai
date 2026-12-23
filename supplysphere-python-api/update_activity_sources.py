from app.core.database import get_connection


def update_sources():

    connection = get_connection()

    try:

        connection.execute(
            """
            UPDATE ai_activity
            SET source = ?
            WHERE source = ?
            """,
            (
                "SupplySphere AI - RFQ Analysis",
                "Python AI Backend"
            )
        )

        connection.execute(
            """
            UPDATE ai_activity
            SET source = ?
            WHERE source = ?
            """,
            (
                "SupplySphere AI - Vendor Evaluation",
                "Swagger Test"
            )
        )

        connection.commit()

        print("Activity sources updated successfully.")

    finally:

        connection.close()


if __name__ == "__main__":
    update_sources()